/**
 * User data controller
 * @module controllers/userController
 */

const { supabase } = require('../config/supabase');

/**
 * Save or update user data
 * Uses upsert logic - creates new user if not exists, updates if exists
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 */
async function saveUserData(req, res) {
  try {
    const { email, blocklist, schedule, stats } = req.body;

    // Validate required fields
    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required'
      });
    }

    // Prepare data for upsert
    const userData = {
      email,
      blocklist: blocklist || [],
      schedule: schedule || {},
      stats: stats || {},
      updated_at: new Date().toISOString()
    };

    // Upsert user data (insert if not exists, update if exists)
    const { data, error } = await supabase
      .from('users_data')
      .upsert(userData, {
        onConflict: 'email',
        returning: 'representation'
      })
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to save user data'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'User data saved successfully',
      data: data[0]
    });
  } catch (error) {
    console.error('Save user data error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
}

/**
 * Load user data by email
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 */
async function loadUserData(req, res) {
  try {
    const { email } = req.query;

    // Validate required fields
    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email query parameter is required'
      });
    }

    // Fetch user data
    const { data, error } = await supabase
      .from('users_data')
      .select('email, blocklist, schedule, stats, updated_at')
      .eq('email', email)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned - user not found
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      console.error('Supabase error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to load user data'
      });
    }

    return res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Load user data error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
}

module.exports = {
  saveUserData,
  loadUserData
};
