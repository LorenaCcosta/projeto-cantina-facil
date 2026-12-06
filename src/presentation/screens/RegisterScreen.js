import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { authRepository } from "../../data/container";
import { validateRegistration } from "../../domain/usecases/authValidation";
import { mapAuthError } from "../../shared/utils/firebaseErrorMapper";
import BackButton from "../components/BackButton";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

const EMPTY_ERRORS = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  terms: "",
};

export default function RegisterScreen() {
  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(EMPTY_ERRORS);

  const isFormIncomplete =
    !email.trim() || !password || !acceptedTerms || !name.trim() || !confirmPassword;

  const handleRegister = async () => {
    const validation = validateRegistration({
      name,
      email,
      password,
      confirmPassword,
      acceptedTerms,
    });

    setErrors(validation.errors);
    if (!validation.isValid) return;

    setLoading(true);
    try {
      const user = await authRepository.register({ email, password, name });
      if (user) {
        navigation.navigate(ROUTES.LOGIN);
        Alert.alert(
          "Cadastro Realizado!",
          "Verifique seu e-mail para ativar a conta em sua caixa de entrada ou a pasta de spam."
        );
      }
    } catch (error) {
      const mapped = mapAuthError(error, "register");
      if (mapped.isAlert) {
        Alert.alert(mapped.alertTitle, mapped.message);
      } else if (mapped.field) {
        setErrors((prev) => ({ ...prev, [mapped.field]: mapped.message }));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <BackButton onPress={() => navigation.goBack()} size={28} />

        <Text style={styles.title}>Crie uma conta</Text>
        <Text style={styles.subtitle}>Os campos em (*) são obrigatórios</Text>

        <Text style={styles.label}>Nome*</Text>
        <TextInput
          placeholder="Somente seu primeiro nome*"
          value={name}
          onChangeText={setName}
          style={styles.input}
          maxLength={12}
          returnKeyType="next"
        />
        {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}

        <Text style={styles.label}>E-mail*</Text>
        <TextInput
          placeholder="E-mail*"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />
        {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Senha*</Text>
          <TextInput
            placeholder="Senha*"
            value={password}
            onChangeText={setPassword}
            style={[styles.input, styles.inputPassword]}
            secureTextEntry={!showPassword}
            returnKeyType="next"
          />
          <TouchableOpacity
            style={styles.iconEye}
            onPress={() => setShowPassword((prev) => !prev)}
            accessibilityLabel={showPassword ? "Ocultar senha" : "Mostrar senha"}
          >
            <MaterialIcons
              name={showPassword ? "visibility" : "visibility-off"}
              size={24}
              color={COLORS.textPrimary}
            />
          </TouchableOpacity>
        </View>
        {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Confirmar senha*</Text>
          <TextInput
            placeholder="Confirmar senha*"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            style={[styles.input, styles.inputPassword]}
            secureTextEntry={!showConfirmPassword}
            returnKeyType="done"
          />
          <TouchableOpacity
            style={styles.iconEye}
            onPress={() => setShowConfirmPassword((prev) => !prev)}
            accessibilityLabel={
              showConfirmPassword
                ? "Ocultar confirmação de senha"
                : "Mostrar confirmação de senha"
            }
          >
            <MaterialIcons
              name={showConfirmPassword ? "visibility" : "visibility-off"}
              size={24}
              color={COLORS.textPrimary}
            />
          </TouchableOpacity>
        </View>
        {errors.confirmPassword ? (
          <Text style={styles.errorText}>{errors.confirmPassword}</Text>
        ) : null}

        <View style={styles.checkboxContainer}>
          <MaterialIcons
            onPress={() => setAcceptedTerms((prev) => !prev)}
            name={acceptedTerms ? "check-box" : "check-box-outline-blank"}
            size={24}
            color="#0026ff"
            style={styles.checkboxIcon}
          />
          <Text style={styles.termsText}>
            Li e estou de acordo com o{" "}
            <Text
              style={styles.link}
              onPress={() => Linking.openURL("https://example.com/politica")}
            >
              Termo de Uso e Política de Privacidade
            </Text>
          </Text>
        </View>
        {errors.terms ? (
          <Text style={[styles.errorText, styles.termsError]}>{errors.terms}</Text>
        ) : null}

        <TouchableOpacity
          style={[styles.button, isFormIncomplete && styles.disabledButton]}
          onPress={handleRegister}
          disabled={isFormIncomplete || loading}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.buttonText}>Cadastrar</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: SPACING.xl, backgroundColor: COLORS.background },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: SPACING.md,
  },
  subtitle: {
    textAlign: "center",
    color: "#5c5c5c",
    fontSize: FONT_SIZES.md,
  },
  inputWrapper: {
    position: "relative",
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.borderInput,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginTop: SPACING.xl,
  },
  iconEye: {
    position: "absolute",
    right: 16,
    top: 56,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.xs,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 28,
  },
  checkboxIcon: {
    marginRight: 10,
  },
  termsText: {
    flex: 1,
    flexWrap: "wrap",
  },
  link: { color: "blue", textDecorationLine: "underline" },
  button: {
    backgroundColor: COLORS.primaryYellow,
    borderRadius: RADII.md,
    padding: 10,
    alignItems: "center",
    marginTop: 42,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: { fontSize: FONT_SIZES.xl },
  label: { marginLeft: SPACING.sm, marginBottom: -16, marginTop: 22 },
  termsError: { marginLeft: 32 },
  inputPassword: { paddingRight: 54 },
});
