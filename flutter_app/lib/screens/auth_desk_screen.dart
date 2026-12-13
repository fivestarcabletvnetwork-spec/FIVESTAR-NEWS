import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/material.dart';
import 'package:google_sign_in/google_sign_in.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';
import '../models/news_models.dart';
import '../services/firebase_service.dart';

class AuthDeskScreen extends StatefulWidget {
  final AppLanguage language;
  final VoidCallback onArticleSaved;

  const AuthDeskScreen({
    super.key,
    required this.language,
    required this.onArticleSaved,
  });

  @override
  State<AuthDeskScreen> createState() => _AuthDeskScreenState();
}

class _AuthDeskScreenState extends State<AuthDeskScreen> {
  final _service = FivestarFirebaseService();
  final _formKey = GlobalKey<FormState>();
  final _titleGuCtrl = TextEditingController();
  final _titleHiCtrl = TextEditingController();
  final _titleEnCtrl = TextEditingController();
  final _summaryCtrl = TextEditingController();
  final _bodyCtrl = TextEditingController();

  User? _user;
  UserRole _role = UserRole.reader;
  String _districtId = 'porbandar';
  String _category = 'gujarat';
  bool _isBreaking = false;
  bool _busy = false;
  String? _statusMsg;

  @override
  void initState() {
    super.initState();
    _loadCurrentUser();
  }

  Future<void> _loadCurrentUser() async {
    final current = FirebaseAuth.instance.currentUser;
    final role = await _service.resolveRole(current);
    if (!mounted) return;
    setState(() {
      _user = current;
      _role = role;
    });
  }

  Future<void> _signInWithGoogle() async {
    setState(() {
      _busy = true;
      _statusMsg = null;
    });
    try {
      final googleUser = await GoogleSignIn().signIn();
      if (googleUser == null) return;
      final googleAuth = await googleUser.authentication;
      final cred = GoogleAuthProvider.credential(
        accessToken: googleAuth.accessToken,
        idToken: googleAuth.idToken,
      );
      await FirebaseAuth.instance.signInWithCredential(cred);
      await _loadCurrentUser();
    } catch (e) {
      setState(() => _statusMsg = 'Sign-in failed: $e');
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _submitStory() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() {
      _busy = true;
      _statusMsg = null;
    });
    try {
      await _service.publishOrSubmitDraft(
        districtId: _districtId,
        talukaId: 'all',
        category: _category,
        isAdmin: _role == UserRole.admin,
        isBreaking: _isBreaking,
        titleGu: _titleGuCtrl.text,
        titleHi: _titleHiCtrl.text,
        titleEn: _titleEnCtrl.text,
        summary: _summaryCtrl.text,
        body: _bodyCtrl.text,
        imageUrl: FivestarFirebaseService.bundledStitchArticles.first.imageUrl,
      );
      _titleGuCtrl.clear();
      _titleHiCtrl.clear();
      _titleEnCtrl.clear();
      _summaryCtrl.clear();
      _bodyCtrl.clear();
      widget.onArticleSaved();
      setState(() {
        _statusMsg = _role == UserRole.admin
            ? 'Story published live to Firestore.'
            : 'Draft submitted for Admin approval.';
      });
    } catch (e) {
      setState(() => _statusMsg = 'Error: $e');
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  void dispose() {
    _titleGuCtrl.dispose();
    _titleHiCtrl.dispose();
    _titleEnCtrl.dispose();
    _summaryCtrl.dispose();
    _bodyCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isStaff = _role == UserRole.admin || _role == UserRole.reporter;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: FivestarColors.lightSurface,
        foregroundColor: FivestarColors.lightOnSurface,
        title: Text(
          AppStrings.get(widget.language, 'admin_desk'),
          style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
        ),
        actions: [
          if (_user != null)
            TextButton(
              onPressed: () async {
                await FirebaseAuth.instance.signOut();
                await _loadCurrentUser();
              },
              child: const Text('Sign out'),
            ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (_statusMsg != null)
            Container(
              margin: const EdgeInsets.only(bottom: 12),
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: FivestarColors.lightSecondaryContainer,
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                _statusMsg!,
                style: const TextStyle(
                  color: FivestarColors.lightOnSecondaryContainer,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
          if (_user == null)
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: FivestarColors.lightSurface,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: FivestarColors.lightOutlineVariant),
              ),
              child: Column(
                children: [
                  const Icon(
                    Icons.admin_panel_settings,
                    size: 44,
                    color: FivestarColors.brandRed,
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    'Admin & Reporter Authentication',
                    style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 6),
                  const Text(
                    'Sign in with Google to verify your Admin or Reporter role against Firestore.',
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 16),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: FivestarColors.brandRed,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(vertical: 14),
                      ),
                      onPressed: _busy ? null : _signInWithGoogle,
                      child: Text(AppStrings.get(widget.language, 'sign_in_google')),
                    ),
                  ),
                ],
              ),
            )
          else if (!isStaff)
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: FivestarColors.lightSurface,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: FivestarColors.lightOutlineVariant),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Signed in: ${_user!.email}', style: const TextStyle(fontWeight: FontWeight.w700)),
                  const SizedBox(height: 8),
                  const Text('Your role is currently READER. Share your UID with the Admin to enable Reporter access:'),
                  const SizedBox(height: 8),
                  SelectableText('UID: ${_user!.uid}'),
                ],
              ),
            )
          else
            Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${_user!.email} • ${_role.name.toUpperCase()}',
                    style: const TextStyle(
                      color: FivestarColors.brandRed,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 14),
                  TextFormField(
                    controller: _titleGuCtrl,
                    decoration: const InputDecoration(
                      labelText: 'Headline (Gujarati)',
                      border: OutlineInputBorder(),
                    ),
                    validator: (v) => (v == null || v.trim().length < 4) ? 'Required (min 4 chars)' : null,
                  ),
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: _titleHiCtrl,
                    decoration: const InputDecoration(
                      labelText: 'Headline (Hindi - optional)',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: _titleEnCtrl,
                    decoration: const InputDecoration(
                      labelText: 'Headline (English - optional)',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: _summaryCtrl,
                    maxLines: 2,
                    decoration: const InputDecoration(
                      labelText: 'Summary',
                      border: OutlineInputBorder(),
                    ),
                    validator: (v) => (v == null || v.trim().length < 4) ? 'Required' : null,
                  ),
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: _bodyCtrl,
                    maxLines: 4,
                    decoration: const InputDecoration(
                      labelText: 'Full Report Body',
                      border: OutlineInputBorder(),
                    ),
                    validator: (v) => (v == null || v.trim().length < 10) ? 'Min 10 characters' : null,
                  ),
                  if (_role == UserRole.admin) ...[
                    const SizedBox(height: 8),
                    CheckboxListTile(
                      value: _isBreaking,
                      activeColor: FivestarColors.brandRed,
                      contentPadding: EdgeInsets.zero,
                      title: const Text('Mark as Breaking News'),
                      onChanged: (v) => setState(() => _isBreaking = v ?? false),
                    ),
                  ],
                  const SizedBox(height: 14),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: FivestarColors.brandRed,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(vertical: 14),
                      ),
                      onPressed: _busy ? null : _submitStory,
                      child: Text(
                        _role == UserRole.admin
                            ? AppStrings.get(widget.language, 'publish_story')
                            : AppStrings.get(widget.language, 'submit_draft'),
                      ),
                    ),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}
