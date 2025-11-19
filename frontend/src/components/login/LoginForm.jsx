import React, { useState } from "react";
import { TextField, Button, Alert, Box } from "@mui/material";
import { loginUser } from "../../services/authService";

const LoginForm = ({ onSubmit }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const result = await loginUser(username, password);
    if (!result.success) {
      setErrorMsg(result.message);
    return;
    }

    onSubmit();
  };

  return (
    <Box component="form" onSubmit={handleLogin}>

      {errorMsg && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMsg}
        </Alert>
      )}

      <TextField
        fullWidth
        label="Usuario"
        margin="normal"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <TextField
        fullWidth
        type="password"
        label="Contraseña"
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 2 }}
      >
        ENTRAR
      </Button>
    </Box>
  );
};

export default LoginForm;
