import React from 'react';
import { UseFormRegister, UseFormWatch, UseFormSetValue, FieldErrors } from 'react-hook-form';
import { EventFormData } from '@/types/schema';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface TeamSettingsProps {
  register: UseFormRegister<EventFormData>;
  watch: UseFormWatch<EventFormData>;
  setValue: UseFormSetValue<EventFormData>;
  errors: FieldErrors<EventFormData>;
}

export function TeamSettings({ register, watch, setValue, errors }: TeamSettingsProps) {
  const isTeamEvent = watch('isTeamEvent');
  const eventType = watch('eventType');
  
  // Debug logging
  console.log('TeamSettings - eventType:', eventType, 'isTeamEvent:', isTeamEvent);
  
  // Only show team settings for campus events
  const isCampusEvent = eventType === 'campus-event' || eventType === 'campus_event' || eventType === 'Campus Event';

  if (!isCampusEvent) {
    return (
      <div className="text-sm text-gray-500 border p-2 rounded">
        Team settings are only available for Campus Events. Current type: {eventType || 'None selected'}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold mb-4">Team Settings</h3>
        
        <div className="flex items-center space-x-2 mb-4">
          <input
            type="checkbox"
            id="isTeamEvent"
            {...register('isTeamEvent')}
            onChange={(e) => {
              setValue('isTeamEvent', e.target.checked);
              if (!e.target.checked) {
                setValue('minTeamSize', undefined);
                setValue('maxTeamSize', undefined);
              }
            }}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
          />
          <Label htmlFor="isTeamEvent" className="text-sm font-medium text-gray-700">
            Enable team participation
          </Label>
        </div>

        {isTeamEvent && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
            <div>
              <Label htmlFor="minTeamSize" className="block text-sm font-medium text-gray-700 mb-1">
                Minimum Team Size *
              </Label>
              <Input
                id="minTeamSize"
                type="number"
                min="1"
                max="50"
                placeholder="e.g., 2"
                {...register('minTeamSize', { 
                  valueAsNumber: true,
                  required: isTeamEvent ? 'Minimum team size is required for team events' : false
                })}
                className={errors.minTeamSize ? 'border-red-500' : ''}
              />
              {errors.minTeamSize && (
                <p className="text-red-500 text-sm mt-1">{errors.minTeamSize.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="maxTeamSize" className="block text-sm font-medium text-gray-700 mb-1">
                Maximum Team Size *
              </Label>
              <Input
                id="maxTeamSize"
                type="number"
                min="1"
                max="50"
                placeholder="e.g., 5"
                {...register('maxTeamSize', { 
                  valueAsNumber: true,
                  required: isTeamEvent ? 'Maximum team size is required for team events' : false
                })}
                className={errors.maxTeamSize ? 'border-red-500' : ''}
              />
              {errors.maxTeamSize && (
                <p className="text-red-500 text-sm mt-1">{errors.maxTeamSize.message}</p>
              )}
            </div>
          </div>
        )}

        {isTeamEvent && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Team Event Settings:</strong>
              <br />
              • Participants will be able to create or join teams
              <br />
              • Each team will receive a unique 6-digit alphanumeric code
              <br />
              • Team size will be enforced between the min and max values you set
            </p>
          </div>
        )}
      </div>
    </div>
  );
}