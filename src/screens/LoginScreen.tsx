import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type LoginScreenProps = {
  identifier: string;
  password: string;
  submitting: boolean;
  errorMessage: string;
  onIdentifierChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => void;
  onShowRegister: () => void;
};

export function LoginScreen({
  identifier,
  password,
  submitting,
  errorMessage,
  onIdentifierChange,
  onPasswordChange,
  onSubmit,
  onShowRegister,
}: LoginScreenProps) {
  return (
    <View style={styles.shell}>
      <View style={[styles.glowLarge, styles.nonInteractive]} />
      <View style={[styles.glowSmall, styles.nonInteractive]} />

      <View style={styles.card}>
        <View style={styles.headerBlock}>
          <Text style={styles.kicker}>Welcome back</Text>
          <Text style={styles.cardTitle}>Sign in</Text>
          <Text style={styles.cardSubtitle}>Access your dashboard with your email or phone number.</Text>
        </View>

        <View style={styles.formBlock}>
          <Text style={styles.label}>Email or phone number</Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            onChangeText={onIdentifierChange}
            placeholder="name@example.com"
            placeholderTextColor="#8D7D70"
            style={styles.input}
            value={identifier}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            onChangeText={onPasswordChange}
            placeholder="Enter your password"
            placeholderTextColor="#8D7D70"
            secureTextEntry
            style={styles.input}
            value={password}
          />

          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

          <Pressable disabled={submitting} onPress={onSubmit} style={[styles.primaryButton, submitting && styles.buttonDisabled]}>
            {submitting ? <ActivityIndicator color="#FFF8EF" /> : <Text style={styles.primaryButtonText}>Continue</Text>}
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don&apos;t have an account?</Text>
            <Pressable onPress={onShowRegister} style={styles.footerButton}>
              <Text style={styles.footerButtonText}>Create one</Text>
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
    backgroundColor: '#E0C7A2',
    top: -72,
    right: -120,
    opacity: 0.45,
  },
  glowSmall: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#BFD7C6',
    left: -88,
    bottom: -44,
    opacity: 0.5,
  },
  nonInteractive: {
    pointerEvents: 'none',
  },
  card: {
    backgroundColor: 'rgba(255, 252, 247, 0.95)',
    borderRadius: 32,
    paddingHorizontal: 26,
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: 'rgba(113, 87, 67, 0.12)',
    boxShadow: '0px 24px 60px rgba(72, 52, 38, 0.16)',
    maxWidth: 520,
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
    color: '#8A5A2C',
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
    maxWidth: 360,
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
  errorText: {
    color: '#A02D2D',
    marginBottom: 14,
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: '#1E2A24',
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
    color: '#1E2A24',
  },
});