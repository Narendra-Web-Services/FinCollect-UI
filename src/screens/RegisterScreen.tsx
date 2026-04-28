import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { UserRole } from '../api';

type RegisterScreenProps = {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: UserRole;
  submitting: boolean;
  errorMessage: string;
  onFullNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onRoleChange: (value: UserRole) => void;
  onSubmit: () => void;
  onShowLogin: () => void;
};

export function RegisterScreen({
  fullName,
  email,
  phoneNumber,
  password,
  role,
  submitting,
  errorMessage,
  onFullNameChange,
  onEmailChange,
  onPhoneNumberChange,
  onPasswordChange,
  onRoleChange,
  onSubmit,
  onShowLogin,
}: RegisterScreenProps) {
  return (
    <View style={styles.shell}>
      <View style={[styles.glowLarge, styles.nonInteractive]} />
      <View style={[styles.glowSmall, styles.nonInteractive]} />

      <View style={styles.card}>
        <View style={styles.headerBlock}>
          <Text style={styles.kicker}>New account</Text>
          <Text style={styles.cardTitle}>Create account</Text>
          <Text style={styles.cardSubtitle}>Set up your profile and you&apos;ll be signed in right away.</Text>
        </View>

        <View style={styles.formBlock}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            autoCapitalize="words"
            onChangeText={onFullNameChange}
            placeholder="Your full name"
            placeholderTextColor="#8D7D70"
            style={styles.input}
            value={fullName}
          />

          <Text style={styles.label}>Email address</Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            onChangeText={onEmailChange}
            placeholder="name@example.com"
            placeholderTextColor="#8D7D70"
            style={styles.input}
            value={email}
          />

          <Text style={styles.label}>Phone number</Text>
          <TextInput
            keyboardType="phone-pad"
            onChangeText={onPhoneNumberChange}
            placeholder="+919900000001"
            placeholderTextColor="#8D7D70"
            style={styles.input}
            value={phoneNumber}
          />

          <Text style={styles.label}>Role</Text>
          <View style={styles.roleRow}>
            <Pressable
              onPress={() => onRoleChange('admin')}
              style={[styles.roleOption, role === 'admin' && styles.roleOptionActive]}
            >
              <Text style={[styles.roleOptionText, role === 'admin' && styles.roleOptionTextActive]}>Admin</Text>
            </Pressable>
            <Pressable
              onPress={() => onRoleChange('customer')}
              style={[styles.roleOption, role === 'customer' && styles.roleOptionActive]}
            >
              <Text style={[styles.roleOptionText, role === 'customer' && styles.roleOptionTextActive]}>Customer</Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Password</Text>
          <TextInput
            onChangeText={onPasswordChange}
            placeholder="Create a password"
            placeholderTextColor="#8D7D70"
            secureTextEntry
            style={styles.input}
            value={password}
          />

          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

          <Pressable disabled={submitting} onPress={onSubmit} style={[styles.primaryButton, submitting && styles.buttonDisabled]}>
            {submitting ? <ActivityIndicator color="#FFF8EF" /> : <Text style={styles.primaryButtonText}>Create account</Text>}
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <Pressable onPress={onShowLogin} style={styles.footerButton}>
              <Text style={styles.footerButtonText}>Sign in</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    minHeight: 640,
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  glowLarge: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#C7D8F6',
    top: -72,
    left: -110,
    opacity: 0.42,
  },
  glowSmall: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#F2C8AE',
    right: -92,
    bottom: -40,
    opacity: 0.48,
  },
  nonInteractive: {
    pointerEvents: 'none',
  },
  card: {
    backgroundColor: 'rgba(255, 252, 247, 0.96)',
    borderRadius: 32,
    paddingHorizontal: 26,
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: 'rgba(113, 87, 67, 0.12)',
    boxShadow: '0px 24px 60px rgba(72, 52, 38, 0.16)',
    maxWidth: 560,
    width: '100%',
    alignSelf: 'center',
  },
  headerBlock: {
    marginBottom: 28,
  },
  kicker: {
    fontSize: 12,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: '#5C5AA1',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '700',
    color: '#201713',
  },
  cardSubtitle: {
    fontSize: 15,
    lineHeight: 23,
    color: '#68564A',
    marginTop: 8,
    maxWidth: 390,
  },
  formBlock: {
    gap: 4,
  },
  label: {
    fontSize: 13,
    color: '#4C3A2F',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDCDBE',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 15,
    color: '#1F1A17',
    backgroundColor: '#FFFCF7',
    marginBottom: 14,
  },
  roleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  roleOption: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D8C9BC',
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFCF7',
  },
  roleOptionActive: {
    backgroundColor: '#2A315B',
    borderColor: '#2A315B',
  },
  roleOptionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#40352D',
  },
  roleOptionTextActive: {
    color: '#FFF8EF',
  },
  errorText: {
    color: '#A02D2D',
    marginBottom: 14,
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: '#2A315B',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: '#FFF8EF',
    fontSize: 15,
    fontWeight: '700',
  },
  footerRow: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 14,
    color: '#68564A',
  },
  footerButton: {
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  footerButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A315B',
  },
});