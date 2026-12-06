import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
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
import { mapAuthError } from "../../shared/utils/firebaseErrorMapper";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

export default function LoginScreen() {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const isDisabled = !email.trim() || !password || loading;

  const handleLogin = async () => {
    setLoading(true);
    setLoginError("");

    try {
      const user = await authRepository.login(email, password);
      if (user) {
        navigation.reset({
          index: 0,
          routes: [{ name: ROUTES.TABS, params: { screen: ROUTES.HOME_TAB } }],
        });
      }
    } catch (error) {
      const mapped = mapAuthError(error, "login");
      if (mapped.isAlert) {
        Alert.alert(mapped.alertTitle, mapped.message);
      } else {
        setLoginError(mapped.message);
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
        <Image source={require("../../../assets/logo.png")} style={styles.logo} />
        <Text style={styles.title}>Login</Text>

        <Text style={styles.labelEmail}>E-mail</Text>
        <TextInput
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />

        <View style={styles.inputWrapper}>
          <Text style={styles.labelPassword}>Senha</Text>
          <TextInput
            placeholder="Senha"
            value={password}
            onChangeText={setPassword}
            style={[styles.input, styles.inputPassword]}
            secureTextEntry={!showPassword}
            returnKeyType="done"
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

        {loginError ? <Text style={styles.errorText}>{loginError}</Text> : null}

        <Text
          onPress={() => navigation.navigate(ROUTES.RECOVER_ACCOUNT)}
          style={styles.forgotPassword}
        >
          Esqueceu sua senha?
        </Text>

        <TouchableOpacity
          style={[
            styles.primaryButton,
            (!email.trim() || !password) && styles.disabledButton,
          ]}
          onPress={handleLogin}
          disabled={isDisabled}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.primaryButtonText}>Entrar</Text>
          )}
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text>Ou</Text>
          <View style={styles.dividerLine} />
        </View>

        <Text style={styles.registerPrompt}>Não tem uma conta? Crie uma</Text>

        <TouchableOpacity
          style={styles.outlineButton}
          onPress={() => navigation.navigate(ROUTES.REGISTER)}
        >
          <Text style={styles.outlineButtonText}>Criar conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: SPACING.xl, backgroundColor: COLORS.background },
  logo: {
    width: 150,
    height: 150,
    alignSelf: "center",
    marginBottom: SPACING.xl,
    marginTop: 18,
  },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: SPACING.xl,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.xxl,
    marginTop: -18,
  },
  inputWrapper: {
    position: "relative",
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.borderInput,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginBottom: SPACING.xl,
    marginTop: SPACING.xs,
  },
  inputPassword: {
    paddingRight: 54,
  },
  labelEmail: { marginLeft: SPACING.sm, marginBottom: SPACING.xs },
  labelPassword: {
    marginLeft: SPACING.sm,
    marginBottom: SPACING.xs,
    marginTop: SPACING.sm,
  },
  iconEye: {
    position: "absolute",
    right: 16,
    top: 46,
  },
  forgotPassword: {
    color: "blue",
    textAlign: "left",
    marginBottom: 42,
    textDecorationLine: "underline",
    marginTop: -10,
    width: 160,
  },
  primaryButton: {
    backgroundColor: COLORS.primaryYellow,
    borderRadius: RADII.md,
    padding: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  disabledButton: {
    opacity: 0.5,
  },
  primaryButtonText: { fontSize: FONT_SIZES.xl },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginVertical: 10,
    marginBottom: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
  },
  registerPrompt: { textAlign: "center", marginBottom: SPACING.sm },
  outlineButton: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: RADII.md,
    padding: 10,
    alignItems: "center",
  },
  outlineButtonText: { fontSize: FONT_SIZES.xl },
});
