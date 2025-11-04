import { useQuery } from '@tanstack/react-query';
import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';
import { useGetSettings } from './useGetSettings';
import Spinner from '../../ui/Spinner';
import { useEditSettings } from './useEditSettings';

function UpdateSettingsForm() {
  const {isLoading, data: {
    minBookingLength,
    maxBookingLength,
    maxNumberGuestPerBooking,
    breakfastPrice
  } = {}, error} = useGetSettings()
  const {isEditing, editSetting } = useEditSettings()
  function handleUpdate(e, field){
    const {value} = e.target
    if (!value) return
    editSetting({[field]: value})
  }
  if (isLoading) return <Spinner/>
  return (
    <Form>
      <FormRow label='Minimum nights/booking'>
        <Input type='number' id='min-nights' defaultValue={minBookingLength} disabled={isEditing} onBlur={(e) => handleUpdate(e, "minBookingLength")}/>
      </FormRow>
      <FormRow label='Maximum nights/booking'>
        <Input type='number' id='max-nights' defaultValue={maxBookingLength} disabled={isEditing} onBlur={(e) => handleUpdate(e, "maxBookingLength")}/>
      </FormRow>
      <FormRow label='Maximum guests/booking'>
        <Input type='number' id='max-guests' defaultValue={maxNumberGuestPerBooking} disabled={isEditing} onBlur={(e) => handleUpdate(e, "maxNumberGuestPerBooking")}/>
      </FormRow>
      <FormRow label='Breakfast price'>
        <Input type='number' id='breakfast-price' defaultValue={breakfastPrice} disabled={isEditing} onBlur={(e) => handleUpdate(e, "breakfastPrice")}/>
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
