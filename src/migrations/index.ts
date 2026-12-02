import * as migration_20250929_111647 from './20250929_111647';
import * as migration_20260603_161049_add_payload_kv from './20260603_161049_add_payload_kv';
import * as migration_20260604_170128_add_plugins_seo_forms_redirects_drafts from './20260604_170128_add_plugins_seo_forms_redirects_drafts';
import * as migration_20260605_102821_add_importexport_and_redirect_types from './20260605_102821_add_importexport_and_redirect_types';
import * as migration_20260609_121223_add_user_roles from './20260609_121223_add_user_roles';
import * as migration_20260901_060636_reconcile_baseline_to_current from './20260901_060636_reconcile_baseline_to_current';
import * as migration_20260901_135639_add_counter_field_block from './20260901_135639_add_counter_field_block';
import * as migration_20260901_145344_dinning_experience_cta_optional from './20260901_145344_dinning_experience_cta_optional';
import * as migration_20260901_145432_make_dining_cta_optional from './20260901_145432_make_dining_cta_optional';
import * as migration_20260902_111927_press_enquiries_contacts_array from './20260902_111927_press_enquiries_contacts_array';
import * as migration_20260902_121320_our_suites_link from './20260902_121320_our_suites_link';
import * as migration_20260902_130649_add_conditional_logic_to_form_fields from './20260902_130649_add_conditional_logic_to_form_fields';
import * as migration_20260903_065545_enquiry_form_block from './20260903_065545_enquiry_form_block';
import * as migration_20260903_100556_option_selector_single_choice from './20260903_100556_option_selector_single_choice';
import * as migration_20260903_201147_site_header_secondary_cta from './20260903_201147_site_header_secondary_cta';
import * as migration_20260904_075302_alt_ctas from './20260904_075302_alt_ctas';
import * as migration_20260910_082054_locationMapPointCta from './20260910_082054_locationMapPointCta';
import * as migration_20260910_100501_sectionIntroBookingUrl from './20260910_100501_sectionIntroBookingUrl';
import * as migration_20260910_114100_add_journal_listing_block from './20260910_114100_add_journal_listing_block';
import * as migration_20260910_115436_add_our_suites_buttons from './20260910_115436_add_our_suites_buttons';
import * as migration_20260910_120224_remove_our_suites_link from './20260910_120224_remove_our_suites_link';
import * as migration_20260916_075222_scroll_expand_frame from './20260916_075222_scroll_expand_frame';
import * as migration_20260916_080639_scroll_expand_frame_single_image from './20260916_080639_scroll_expand_frame_single_image';
import * as migration_20260916_123614_explore_journeys_cta_toggle from './20260916_123614_explore_journeys_cta_toggle';
import * as migration_20260923_080348_drafts_journeys_offers from './20260923_080348_drafts_journeys_offers';
import * as migration_20261103_074411_partner_logo_size from './20261103_074411_partner_logo_size';

export const migrations = [
  {
    up: migration_20250929_111647.up,
    down: migration_20250929_111647.down,
    name: '20250929_111647',
  },
  {
    up: migration_20260603_161049_add_payload_kv.up,
    down: migration_20260603_161049_add_payload_kv.down,
    name: '20260603_161049_add_payload_kv',
  },
  {
    up: migration_20260604_170128_add_plugins_seo_forms_redirects_drafts.up,
    down: migration_20260604_170128_add_plugins_seo_forms_redirects_drafts.down,
    name: '20260604_170128_add_plugins_seo_forms_redirects_drafts',
  },
  {
    up: migration_20260605_102821_add_importexport_and_redirect_types.up,
    down: migration_20260605_102821_add_importexport_and_redirect_types.down,
    name: '20260605_102821_add_importexport_and_redirect_types',
  },
  {
    up: migration_20260609_121223_add_user_roles.up,
    down: migration_20260609_121223_add_user_roles.down,
    name: '20260609_121223_add_user_roles',
  },
  {
    up: migration_20260901_060636_reconcile_baseline_to_current.up,
    down: migration_20260901_060636_reconcile_baseline_to_current.down,
    name: '20260901_060636_reconcile_baseline_to_current',
  },
  {
    up: migration_20260901_135639_add_counter_field_block.up,
    down: migration_20260901_135639_add_counter_field_block.down,
    name: '20260901_135639_add_counter_field_block',
  },
  {
    up: migration_20260901_145344_dinning_experience_cta_optional.up,
    down: migration_20260901_145344_dinning_experience_cta_optional.down,
    name: '20260901_145344_dinning_experience_cta_optional',
  },
  {
    up: migration_20260901_145432_make_dining_cta_optional.up,
    down: migration_20260901_145432_make_dining_cta_optional.down,
    name: '20260901_145432_make_dining_cta_optional',
  },
  {
    up: migration_20260902_111927_press_enquiries_contacts_array.up,
    down: migration_20260902_111927_press_enquiries_contacts_array.down,
    name: '20260902_111927_press_enquiries_contacts_array',
  },
  {
    up: migration_20260902_121320_our_suites_link.up,
    down: migration_20260902_121320_our_suites_link.down,
    name: '20260902_121320_our_suites_link',
  },
  {
    up: migration_20260902_130649_add_conditional_logic_to_form_fields.up,
    down: migration_20260902_130649_add_conditional_logic_to_form_fields.down,
    name: '20260902_130649_add_conditional_logic_to_form_fields',
  },
  {
    up: migration_20260903_065545_enquiry_form_block.up,
    down: migration_20260903_065545_enquiry_form_block.down,
    name: '20260903_065545_enquiry_form_block',
  },
  {
    up: migration_20260903_100556_option_selector_single_choice.up,
    down: migration_20260903_100556_option_selector_single_choice.down,
    name: '20260903_100556_option_selector_single_choice',
  },
  {
    up: migration_20260903_201147_site_header_secondary_cta.up,
    down: migration_20260903_201147_site_header_secondary_cta.down,
    name: '20260903_201147_site_header_secondary_cta',
  },
  {
    up: migration_20260904_075302_alt_ctas.up,
    down: migration_20260904_075302_alt_ctas.down,
    name: '20260904_075302_alt_ctas',
  },
  {
    up: migration_20260910_082054_locationMapPointCta.up,
    down: migration_20260910_082054_locationMapPointCta.down,
    name: '20260910_082054_locationMapPointCta',
  },
  {
    up: migration_20260910_100501_sectionIntroBookingUrl.up,
    down: migration_20260910_100501_sectionIntroBookingUrl.down,
    name: '20260910_100501_sectionIntroBookingUrl',
  },
  {
    up: migration_20260910_114100_add_journal_listing_block.up,
    down: migration_20260910_114100_add_journal_listing_block.down,
    name: '20260910_114100_add_journal_listing_block',
  },
  {
    up: migration_20260910_115436_add_our_suites_buttons.up,
    down: migration_20260910_115436_add_our_suites_buttons.down,
    name: '20260910_115436_add_our_suites_buttons',
  },
  {
    up: migration_20260910_120224_remove_our_suites_link.up,
    down: migration_20260910_120224_remove_our_suites_link.down,
    name: '20260910_120224_remove_our_suites_link',
  },
  {
    up: migration_20260916_075222_scroll_expand_frame.up,
    down: migration_20260916_075222_scroll_expand_frame.down,
    name: '20260916_075222_scroll_expand_frame',
  },
  {
    up: migration_20260916_080639_scroll_expand_frame_single_image.up,
    down: migration_20260916_080639_scroll_expand_frame_single_image.down,
    name: '20260916_080639_scroll_expand_frame_single_image',
  },
  {
    up: migration_20260916_123614_explore_journeys_cta_toggle.up,
    down: migration_20260916_123614_explore_journeys_cta_toggle.down,
    name: '20260916_123614_explore_journeys_cta_toggle',
  },
  {
    up: migration_20260923_080348_drafts_journeys_offers.up,
    down: migration_20260923_080348_drafts_journeys_offers.down,
    name: '20260923_080348_drafts_journeys_offers',
  },
  {
    up: migration_20261103_074411_partner_logo_size.up,
    down: migration_20261103_074411_partner_logo_size.down,
    name: '20261103_074411_partner_logo_size'
  },
];
