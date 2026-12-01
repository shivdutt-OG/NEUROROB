const supabase = require('../config/supabase');

/**
 * Logs an administrative action to the database.
 * @param {string} adminId - The UUID of the admin performing the action.
 * @param {string} action - Description of the action (e.g., 'CREATE_PRODUCT', 'UPDATE_ORDER_STATUS').
 * @param {string} targetRecord - The ID or identifier of the record being modified.
 * @param {object} details - Additional JSON details about the action (e.g., previous state, new state).
 */
const logAdminAction = async (adminId, action, targetRecord, details = {}) => {
  try {
    const { error } = await supabase
      .from('admin_logs')
      .insert([{
        admin_id: adminId,
        action: action,
        target_record: targetRecord,
        details: details
      }]);

    if (error) {
      console.error('[Admin Logger] Failed to insert log:', error.message);
    }
  } catch (err) {
    console.error('[Admin Logger] Error:', err.message);
  }
};

module.exports = { logAdminAction };
