import { Router } from 'express';
import axios from 'axios';
import { z } from 'zod';

const router = Router();

const RPACPC_API_URL = process.env.RPACPC_API_URL || 'https://rpacpc.nmc.org.in/api';
const RPACPC_API_KEY = process.env.RPACPC_API_KEY;

// Schema for RPACPC verification request
const VerificationRequestSchema = z.object({
  consent: z.literal('Y'),
  registration_number: z.string().min(1),
  year_of_registration: z.string().regex(/^\d{4}$/),
  state_medical_council_code: z.string().min(1)
});

// Verify MBBS registration via RPACPC API
router.post('/verify', async (req, res) => {
  try {
    const data = VerificationRequestSchema.parse(req.body);
    
    const response = await axios.post(
      `${RPACPC_API_URL}/verify`,
      {
        ...data,
        api_key: RPACPC_API_KEY
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 30000
      }
    );

    // Parse RPACPC response
    const verificationResult = {
      valid: response.data.valid || false,
      doctor_name: response.data.doctor_name || null,
      registration_date: response.data.registration_date || null,
      qualification: response.data.qualification || null,
      council_name: response.data.council_name || null,
      verified_at: new Date().toISOString()
    };

    res.json(verificationResult);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Invalid request data',
        details: error.errors
      });
    }

    if (axios.isAxiosError(error)) {
      return res.status(error.response?.status || 500).json({
        error: 'RPACPC API error',
        message: error.response?.data?.message || error.message
      });
    }

    res.status(500).json({
      error: 'Verification failed',
      message: error.message
    });
  }
});

// Get state medical council codes
router.get('/councils', async (req, res) => {
  try {
    const response = await axios.get(`${RPACPC_API_URL}/councils`, {
      headers: {
        'Accept': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error: any) {
    // Return fallback council codes if API fails
    const fallbackCouncils = [
      { code: 'MMC', name: 'Maharashtra Medical Council' },
      { code: 'DMC', name: 'Delhi Medical Council' },
      { code: 'KMC', name: 'Karnataka Medical Council' },
      { code: 'TNC', name: 'Tamil Nadu Medical Council' },
      { code: 'GMC', name: 'Gujarat Medical Council' },
      { code: 'AMC', name: 'Andhra Pradesh Medical Council' },
      { code: 'BMC', name: 'Bengal Medical Council' },
      { code: 'UPMC', name: 'Uttar Pradesh Medical Council' }
    ];

    res.json(fallbackCouncils);
  }
});

export { router as rpacpcRouter };
