import type { Service } from '@/lib/services';

type TaskContent<S extends Service['id']> = {
  task: Extract<Service, { id: S }>['tasks'][number];
  title: string;
  description: string;
  prompt: string;
};

export const deliveryOptions = [
  { task: 'Packages and parcels', title: 'Parcels', description: 'Everyday packages, small orders and boxed items.', prompt: 'Share the number of parcels, approximate size and weight.' },
  { task: 'Document delivery', title: 'Documents', description: 'Paperwork and documents that need to reach their destination.', prompt: 'Tell us what needs collecting and whether you have a preferred delivery time.' },
  { task: 'Small to medium loads', title: 'Small & medium loads', description: 'Items beyond an everyday parcel, subject to available carrying capacity.', prompt: 'Include approximate dimensions, weight and whether loading assistance is needed.' },
  { task: 'Other delivery', title: 'Something else', description: 'Tell us about an item that does not fit the other options.', prompt: 'Describe the item and any handling or access requirements.' },
] as const satisfies readonly TaskContent<'delivery'>[];

export const maintenanceOptions = [
  { task: 'General repairs and handyman work', title: 'General repairs', description: 'Everyday fixes and small handyman jobs that keep a property in working order.', prompt: 'Describe the item, where it is and what is not working.' },
  { task: 'Painting and touch-ups', title: 'Painting & touch-ups', description: 'Refresh worn surfaces, walls, doors or areas that need a little attention.', prompt: 'Tell us about the surface, its approximate size and whether paint is available.' },
  { task: 'Minor plumbing', title: 'Minor plumbing', description: 'Enquire about small plumbing-related maintenance tasks, subject to scope and availability.', prompt: 'Describe the issue and where it occurs. Confirm the scope before arrangements.' },
  { task: 'Minor electrical enquiry', title: 'Minor electrical enquiries', description: 'Discuss the issue first so the required scope and suitably authorised provider can be confirmed.', prompt: 'Describe the problem without attempting work on electrical equipment.' },
  { task: 'Garden and outdoor maintenance', title: 'Garden & outdoor upkeep', description: 'Practical upkeep for outdoor areas around a property.', prompt: 'Tell us the approximate area, type of upkeep and access requirements.' },
  { task: 'Pressure washing', title: 'Pressure washing', description: 'Enquire about cleaning suitable outdoor surfaces and paving.', prompt: 'Tell us which surface needs attention and roughly how large it is.' },
  { task: 'Other maintenance', title: 'Something else', description: 'Have a list of jobs or an issue that does not fit a category? Start with a conversation.', prompt: 'Describe the work and any materials or access considerations.' },
] as const satisfies readonly TaskContent<'property-maintenance'>[];

export const pestOptions = [
  { task: 'Ants', title: 'Ants', description: 'Tell us about ant activity you have noticed inside or around the property.', prompt: 'Where have you seen them, and how often?' },
  { task: 'Cockroaches', title: 'Cockroaches', description: 'Share where you are noticing activity so the concern can be discussed.', prompt: 'Which rooms are affected, and when did you first notice them?' },
  { task: 'Rodents', title: 'Rodents', description: 'Enquire about suspected rodent activity around your home or premises.', prompt: 'Describe the signs you have noticed and where they occur.' },
  { task: 'Termites', title: 'Termites', description: 'Let us know if you have observed signs you suspect may be related to termites.', prompt: 'Describe the affected area and any visible signs; confirm assessment and scope.' },
  { task: 'Mosquitoes', title: 'Mosquitoes', description: 'Discuss recurring mosquito concerns in indoor or outdoor areas.', prompt: 'Tell us where the activity is most noticeable and when it occurs.' },
  { task: 'Other pest concern', title: 'Not sure / other', description: 'You do not need to identify the pest before starting an enquiry.', prompt: 'Describe what you have noticed, where it is happening and how long it has been occurring.' },
] as const satisfies readonly TaskContent<'pest-control'>[];
