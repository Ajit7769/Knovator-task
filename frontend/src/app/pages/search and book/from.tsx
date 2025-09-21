import React, { useState } from 'react'
import { getData, postData } from '../../api/fetchData';
import PageLayout from '../../components/layout/PageLayout';
import { App_Url } from '../../utils/static';
import { useForm } from 'react-hook-form';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { toast } from 'react-toastify';

interface Vehicle {
    _id: string;
    name: string;
    capacityKg: number;
    tyres: number;
    estimatedRideDurationHours: number;
}

const Form = () => {
    const { register, handleSubmit, formState: { errors }, watch, reset } = useForm({
        defaultValues: {
            capacityRequired: "",
            fromPincode: "",
            toPincode: "",
            startTime: "",
        }
    });

    const [results, setResults] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const search = async (data: any) => {
        setLoading(true);
        setMsg(null);

        const q = {
            capacityRequired: Number(data.capacityRequired || 0),
            fromPincode: data.fromPincode,
            toPincode: data.toPincode,
            startTime: data.startTime,
        };
        await getData(App_Url.link.ENDPOINT_LINKS.AVAILABLE_VEHICLE, q)?.then((response) => {
            if (response?.data?.success) {
                setResults(response?.data?.available || []);
            }
        })?.catch((error) => {
            console.log("error ::", error)
            toast.error(error)
        })?.finally(() => {
            setLoading(false)
        })
    };

    const book = async (vehicleId: string) => {
        setLoading(true);
        setMsg(null);
        const payload = {
            vehicleId,
            fromPincode: watch("fromPincode"),
            toPincode: watch("toPincode"),
            startTime: watch("startTime"),
            customerId: 'demo-customer' // Replace with actual customer if needed
        };

        await postData(App_Url.link.ENDPOINT_LINKS.BOOK_VEHICLE, payload)?.then((response) => {
            if (response?.data?.success === true) {
                toast.success(response?.data?.message)
                setResults(prev => prev.filter(r => r._id !== vehicleId));
            }
        })?.catch((error) => {
            console.log("error ::", error)
            toast.error(error)
        })?.finally(() => {
            setLoading(false)
        })
        // Remove booked vehicle
    };

    return (
        <PageLayout className='bg-white m-5 relative'>
            {/* Loader Overlay */}
            <div className="p-4 max-w-3xl mx-auto">
                <h2 className="text-xl font-bold mb-4">Search & Book</h2>

                {msg && (
                    <div className={`mb-3 p-2 ${msg.type === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
                        {msg.text}
                    </div>
                )}

                <form onSubmit={handleSubmit(search)} className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">

                    <InputField
                        label="From Pincode"
                        placeholder="From Pincode"
                        required
                        register={register("fromPincode", { required: "From Pincode is required" })}
                        error={errors.fromPincode?.message}
                        inputClassName="p-2 h-12 rounded"
                    />

                    <InputField
                        label="To Pincode"
                        placeholder="To Pincode"
                        required
                        register={register("toPincode", { required: "To Pincode is required" })}
                        error={errors.toPincode?.message}
                        inputClassName="p-2 h-12 rounded"
                    />

                    <InputField
                        label="Capacity Required"
                        placeholder="Capacity Required"
                        required
                        register={register("capacityRequired", { required: "Capacity is required" })}
                        error={errors.capacityRequired?.message}
                        inputClassName="p-2 h-12 rounded"
                    />

                    <div className="flex flex-col">
                        <label className="my-1 text-xs">Start Time</label>
                        <input
                            type="datetime-local"
                            className="p-2 h-12 border rounded"
                            {...register("startTime", { required: "Start time is required" })}
                        />
                        {errors.startTime && (
                            <span className="text-red-500 text-sm mt-1">{errors.startTime.message}</span>
                        )}
                    </div>

                    <div className="col-span-full">
                        <Button className='px-10 py-2 rounded-md text-white bg-primary-blue' type='submit' label={'Search'} disabled={loading} spinnerColor={'bg-white'} isLoading={loading} />
                    </div>
                </form>

                <div className="space-y-3">
                    {results.length === 0 && <div>No available vehicles</div>}
                    {results.map(v => (
                        <div key={v._id} className="p-3 border rounded flex justify-between items-center">
                            <div>
                                <div className="font-semibold">{v.name}</div>
                                <div>Capacity: {v.capacityKg} Kg — Tyres: {v.tyres}</div>
                                <div>Estimated duration: {v.estimatedRideDurationHours} hours</div>
                            </div>
                            <div>
                                  <Button  onClick={() => book(v._id)} className='px-10 py-2 rounded-md text-white bg-primary-blue' type='submit' label={'Book Now'} disabled={loading} spinnerColor={'bg-white'} isLoading={loading} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageLayout>
    );
}

export default Form;
