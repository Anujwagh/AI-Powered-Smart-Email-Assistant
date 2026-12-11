
import { Box, CircularProgress, Container, TextField, Typography } from '@mui/material'
import { FormControl, InputLabel, Select, MenuItem, Button } from '@mui/material';
import './App.css'
import { useState } from 'react'
import axios from 'axios';

function App() {
  
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const respone = await axios.post("http://localhost:8080/api/email/generate",{
      emailContent,
      tone
    });
    setGeneratedReply(typeof respone.data === 'string' ?
      respone.data : JSON.stringify(respone.data)
    );
    } catch (error) {
      console.error("Error generating reply:", error);
    }finally{
      setLoading(false);
    }

    
  }


  return (
    <>
      <Container maxWidth="md" sx={{py:4}}>
        <Typography variant='h3' component="h1" gutterBottom>
          Email Reply Generator
        </Typography>

        <Box sx={{mx: 3}}>
          <TextField
            fullWidth
            multiline
            rows={6}
            variant='outlined'
            label="Original Email Content"
            value={emailContent || ''}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{mb:2}}

          />

          <FormControl fullWidth sx={{mb:2}}>
            <InputLabel>Tone (Optional)</InputLabel>
            <Select
             
              value={tone || ''}
              label="Tone (Optional)"
              onChange={(e) => setTone(e.target.value)}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="Professsional">Professsional</MenuItem>
              <MenuItem value="Casual">Casual</MenuItem>
              <MenuItem value="Friendly">Friendly</MenuItem>
            </Select>
          </FormControl>

            <Button sx={{mb:2}}
                    variant="contained" 
                    onClick={handleSubmit}
                    disabled={!emailContent || loading}>
              {loading ? <CircularProgress size={24}/> : "Generate Reply"}
            </Button>
        </Box>


        <Box sx={{mx: 3}}>
          <TextField
            fullWidth
            multiline
            rows={6}
            variant='outlined'
            value={generatedReply || ''}
            slotProps={{ input: { readOnly: true } }}
            //inputprops={{readonly: true}}
            sx={{mb:2}}

          />

          <Button 
              
              variant='outlined'
              onClick={() => navigator.clipboard.writeText(generatedReply)}>
            Copy To Clipboard
          </Button>
        </Box>

      </Container>
    </>
  )
}

export default App
