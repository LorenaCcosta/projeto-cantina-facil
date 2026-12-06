import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { authRepository } from "../../data/container";
import { validatePasswordReset } from "../../domain/usecases/authValidation";
import { mapAuthError } from "../../shared/utils/firebaseErrorMapper";
import BackButton from "../components/BackButton";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

export default function ResetPasswordScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const redirectTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleReset = async () => {
    setMessage("");
    setErrorMsg("");

    const validation = validatePasswordReset(email);
    if (!validation.isValid) {
      setErrorMsg(validation.error);
      return;
    }

    setLoading(true);
    try {
      await authRepository.sendPasswordReset(email);
      setMessage("E-mail para redefinir senha enviado.");
      setEmail("");
      redirectTimerRef.current = setTimeout(() => {
        navigation.goBack();
      }, 2000);
    } catch (error) {
      const mapped = mapAuthError(error, "resetPassword");
      setErrorMsg(mapped.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <BackButton onPress={() => navigation.goBack()} size={28} />
      <Text style={styles.title}>Redefinir Senha</Text>
      <Text style={styles.subtitle}>
        Verifique sua caixa de entrada e também a pasta de spam ou promoções.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
      {message ? <Text style={styles.successText}>{message}</Text> : null}

      <TouchableOpacity
        style={[styles.button, !email.trim() && styles.disabledButton]}
        onPress={handleReset}
        disabled={!email.trim() || loading}
      >
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={styles.buttonText}>Enviar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.xl,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: "500",
    marginBottom: SPACING.md,
    textAlign: "center",
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: "#5c5c5c",
    marginBottom: SPACING.lg,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.borderInput,
    borderRadius: RADII.md,
    padding: SPACING.md,
  },
  button: {
    backgroundColor: COLORS.primaryYellow,
    borderRadius: RADII.md,
    padding: 10,
    alignItems: "center",
    marginTop: 28,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: FONT_SIZES.xl,
  },
  errorText: {
    color: COLORS.error,
    marginTop: SPACING.sm,
  },
  successText: {
    color: COLORS.success,
    marginTop: SPACING.sm,
  },
});
