import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { FormEventHandler, useContext, useRef, useState } from 'react';
import config from '../utils/config';
import axios from 'axios';
import { Alert } from '@mui/material';
import { useRouter } from 'next/router';
import { AuthContext } from '../pages/_app';
import { storeUserData } from '../utils/services/auth';
import LoadingIndicator from '../components/LoadingIndicator';

export default function Login() {
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const phoneRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const { changeAuth } = useContext(AuthContext);
  const router = useRouter();

  const onSubmit: FormEventHandler<HTMLFormElement> = async (ev) => {
    ev.preventDefault();
    setError('');
    setProcessing(true);
    try {
      const response = await axios.post(`${config.backendUrl}/login`, {
        phone: phoneRef.current?.value,
        password: passwordRef.current?.value,
      });
      const { jwtToken, name, role } = response.data;
      storeUserData({ userToken: jwtToken.token, name, role });
      changeAuth(true);
      router.push('/');
    } catch (err: any) {
      try {
        setError(err.response?.data?.message || 'An unknown error has occurred');
      } catch {
        setError('An unknown error has occurred');
      }
    }
    setProcessing(false);
  };

  return (
    <div
      style={{
        background: '#000000',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Dialog
        open
        maxWidth="xs"
        fullWidth
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: '#0f0f0f',
            color: '#e0e0e0',
            border: '1px solid #222',
            boxShadow: '0 8px 32px rgba(0,0,0,0.9)',
          },
          '& .MuiDialogTitle-root': {
            background: 'linear-gradient(135deg, #111 0%, #1a1a1a 100%)',
            borderBottom: '1px solid #222',
          },
          '& .MuiDialogContent-root': {
            backgroundColor: '#0f0f0f',
          },
          '& .MuiDialogActions-root': {
            backgroundColor: '#0a0a0a',
            borderTop: '1px solid #222',
          },
        }}
      >
        <DialogTitle sx={{ color: '#ffffff', fontWeight: 600 }}>
          Login
        </DialogTitle>

        <form onSubmit={onSubmit}>
          <DialogContent>
            {error && (
              <Alert
                variant="filled"
                severity="error"
                sx={{
                  mb: 2,
                  backgroundColor: '#4a0000',
                  color: '#ffcccc',
                  '& .MuiAlert-icon': { color: '#ff9999' },
                }}
              >
                {error}
              </Alert>
            )}

            <TextField
              autoFocus
              margin="dense"
              id="name"
              label="Phone Number"
              type="text"
              fullWidth
              variant="outlined"
              inputRef={phoneRef}
              required
              inputProps={{
                minLength: 11,
                maxLength: 11,
                pattern: '[0-9]+',
              }}
              sx={{
                mb: 2.5,
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#444',
                  },
                  '&:hover fieldset': {
                    borderColor: '#666',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#1976d2',
                  },
                  backgroundColor: '#1a1a1a',
                  color: '#e0e0e0',
                },
                '& .MuiInputLabel-root': {
                  color: '#aaa',
                  '&.Mui-focused': {
                    color: '#90caf9',
                  },
                },
                '& .MuiInputBase-input': {
                  color: '#f5f5f5',
                },
              }}
            />

            <TextField
              margin="dense"
              id="password"
              label="Password"
              type="password"
              fullWidth
              variant="outlined"
              inputRef={passwordRef}
              required
              sx={{
                mb: 1,
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#444',
                  },
                  '&:hover fieldset': {
                    borderColor: '#666',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#1976d2',
                  },
                  backgroundColor: '#1a1a1a',
                  color: '#e0e0e0',
                },
                '& .MuiInputLabel-root': {
                  color: '#aaa',
                  '&.Mui-focused': {
                    color: '#90caf9',
                  },
                },
                '& .MuiInputBase-input': {
                  color: '#f5f5f5',
                },
              }}
            />
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button
              onClick={() => {}}
              sx={{
                color: '#bbb',
                '&:hover': { backgroundColor: '#222' },
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={processing}
              sx={{
                backgroundColor: '#1976d2',
                '&:hover': {
                  backgroundColor: '#1565c0',
                },
                '&.Mui-disabled': {
                  backgroundColor: '#0d47a1',
                  color: '#777',
                },
              }}
            >
              Login
            </Button>
          </DialogActions>
        </form>

        <LoadingIndicator open={processing} />
      </Dialog>
    </div>
  );
}