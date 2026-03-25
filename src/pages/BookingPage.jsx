// BookingPage.jsx
// Page 3 — Book an Appointment
// Styling approach: Material UI
//
// No CSS files for this page — all styling comes from MUI components and the sx prop.
// The imports and data are provided. Your job is to build the JSX using MUI components (TODOs 25–30).
//
// Make sure you have run: npm install @mui/material @emotion/react @emotion/styled

import { useState } from 'react';
import Chip from '@mui/material/Chip';//show the selected stylist's name as a tag once chosen
import Avatar from '@mui/material/Avatar' //add an initial avatar next to each stylist name in the dropdown
import Rating from '@mui/material/Rating'; //let the user rate their experience after confirming (1–5 stars)
import Accordion from '@mui/material/Accordion'; //collapse the "Your Details" and "Appointment" sections independently
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Stepper from '@mui/material/Stepper';//Stepper — break the form into steps: Details → Appointment → Confirm
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Tooltip from '@mui/material/Tooltip';//Tooltip — wrap the Confirm button with a tooltip that says "Make sure all fields are filled"
import CircularProgress from '@mui/material/CircularProgress';//CircularProgress — show a loading spinner for 2 seconds after clicking Confirm, then show the Alert
import Snackbar from '@mui/material/Snackbar'; //Snackbar — replace the Alert with a Snackbar notification that appears at the bottom of the screen

// MUI components are already imported for you
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import Alert from '@mui/material/Alert';
import MenuItem from '@mui/material/MenuItem';

const stylists = ['Aria Chen', 'Marcus Webb', 'Priya Nair', 'No preference'];

export default function BookingPage() {
  const [budget, setBudget] = useState(100);
  const [submitted, setSubmitted] = useState(false);
  const [selectedStylist, setSelectedStylist] = useState('');
  const [rating, setRating] = useState(0);
  const [activeStep, setActiveStep] = useState(0);//activeStep-- which step the user is currently on
  const steps = ['Details', 'Appointment', 'Confirm'];
  const [loading, setLoading] = useState(false); //create state to track whether the spinner should be shown

  const handleConfirm = ()=>{//create a function to run when the confirm button is clicked
    setLoading(true);//turn loading on so the spinner appears
    setSubmitted(false); //hides the success alert while waiting

    setTimeout(()=>{//wait 2 seconds before running the code inside
      setLoading(false);//the spinner disappears
      setSubmitted(true);//shows the success alert
    }, 2000);
  };

  return (
    // TODO 25: Wrap everything in a Container with maxWidth="sm" and sx={{ py: 4 }}
    <Container maxWidth="sm" sx={{py:4}}>

      {/* TODO 26: Replace this div with a Box — dark background, white text, centred, with padding and border-radius */}
      {/* Inside it, add two Typography components: h4 for "Gloss & Co", body1 for "Book an Appointment" */}
      <Box
        sx={{
          backgroundColor: '#1a1a2e',
          color: 'white',
          p: 4,
          borderRadius: 2,
          textAlign: 'center',
        }}
      >
        <Typography variant="h4">Gloss & Co</Typography>
        <Typography variant="body1">Book an Appointment</Typography>
      </Box>
      
      <Stepper activeStep={activeStep} sx={{mt:3, mb:3}}>
        {steps.map((label)=>(
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* TODO 27: Replace this div with a Stack spacing={3} */}
      <Stack spacing={3}>
        {activeStep === 0 && (
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Your Details</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={3}>
                <TextField label="Full Name" variant="outlined" fullWidth />
                <TextField label="Email Address" variant="outlined" fullWidth />
                <TextField label="Phone Number" variant="outlined" fullWidth />
              </Stack>
            </AccordionDetails>
          </Accordion>
        )}

        {activeStep === 1 && (
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Appointment</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={3}>
                <TextField type="date" variant="outlined" fullWidth />
                <TextField
                  select
                  label="Preferred Stylist"
                  variant="outlined"
                  fullWidth
                  value={selectedStylist}
                  onChange={(e) => setSelectedStylist(e.target.value)}
                >
                  {stylists.map((s) => (
                    <MenuItem key={s} value={s}>
                      <Avatar sx={{ width: 24, height: 24, mr: 1 }}>{s[0]}</Avatar>
                      {s}
                    </MenuItem>
                  ))}
                </TextField>
                {selectedStylist && <Chip label={selectedStylist} color="primary" />}
                <Typography>Budget: ${budget}</Typography>
                <Slider
                  min={20}
                  max={300}
                  step={10}
                  value={budget}
                  onChange={(event, newValue) => setBudget(newValue)}
                  valueLabelDisplay="auto"
                />
              </Stack>
            </AccordionDetails>
          </Accordion>
        )}

        {activeStep === 2 && (
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Confirm</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={2}>
                <Typography>Review your booking details and confirm.</Typography>

                {loading && <CircularProgress/>}

                {submitted && (
                  <>
                    <Typography sx={{ mt: 2 }}>Rate your experience:</Typography>
                    <Rating
                      name="experience-rating"
                      value={rating}
                      onChange={(event, newValue) => setRating(newValue)}
                      max={5}
                    />
                  </>
                )}
              </Stack>
            </AccordionDetails>
          </Accordion>
        )}

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            onClick={() => setActiveStep(activeStep - 1)}
            disabled={activeStep === 0}
          >
            Back
          </Button>
          {activeStep < steps.length - 1 ? (
            <Button variant="contained" onClick={() => setActiveStep(activeStep + 1)}>
              Next
            </Button>
          ) : (
            <Button variant="contained" onClick={handleConfirm}>
              Confirm Booking
            </Button>
          )}
        </Stack>
      </Stack>
      <Snackbar
        open={submitted} //opens the snackbar
        autoHideDuration={3000}
        onClose={()=> setSubmitted(false)}
        message="Booking submitted successfully"
        anchorOrigin={{vertical: 'bottom', horizontal: 'center'}}
      />

    </Container>
  );
}
