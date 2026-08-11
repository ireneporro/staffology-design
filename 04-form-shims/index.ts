// Design System Shims — bridge components for migrating from MUI to DS primitives.
// Each shim wraps a DS primitive with field-level conveniences (label, error, helper text)
// that MUI TextField provided as a compound component.

export {Textarea} from './Textarea'
export type {TextareaProps} from './Textarea'

export {SearchInput} from './SearchInput'
export type {SearchInputProps} from './SearchInput'

export {ComboboxMulti} from './ComboboxMulti'
export type {ComboboxMultiProps, ComboboxMultiOption, ComboboxMultiOptionMeta} from './ComboboxMulti'

export {ComboboxAsync} from './ComboboxAsync'
export type {ComboboxAsyncProps} from './ComboboxAsync'

export {GooglePlacesCombobox} from './GooglePlacesCombobox'
export type {GooglePlacesComboboxProps} from './GooglePlacesCombobox'

export {FormikInput, FormikTextarea, FormikSelect, FormikCombobox, FormikComboboxMulti, FormikPasswordInput, FormikGooglePlacesCombobox} from './formik'
export type {FormikInputProps} from './formik/FormikInput'
export type {FormikTextareaProps} from './formik/FormikTextarea'
export type {FormikSelectProps} from './formik/FormikSelect'
export type {FormikComboboxProps} from './formik/FormikCombobox'
export type {FormikComboboxMultiProps} from './formik/FormikComboboxMulti'
export type {FormikPasswordInputProps} from './formik/FormikPasswordInput'
export type {FormikGooglePlacesComboboxProps} from './formik/FormikGooglePlacesCombobox'

// Re-export field parts for consumers that need custom field layouts
export {FieldLabel, FieldHelper, FieldWrapper, RequiredIndicator} from './FieldParts'

export {Chip} from './Chip'
export type {ChipProps, ChipTone} from './Chip'

export {ConfirmDialog} from './ConfirmDialog'
export type {ConfirmDialogProps} from './ConfirmDialog'

export {FormDialog} from './FormDialog'
export type {FormDialogProps} from './FormDialog'

export {ResponsiveTabs} from './ResponsiveTabs'
export type {ResponsiveTabsProps, ResponsiveTab} from './ResponsiveTabs'
