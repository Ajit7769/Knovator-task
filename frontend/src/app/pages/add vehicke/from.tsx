import React, { useState } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useForm } from 'react-hook-form';
import InputField from '../../components/InputField';
import { postData } from '../../api/fetchData';
import { App_Url } from '../../utils/static';
import Button from '../../components/Button';
import { toast } from 'react-toastify';

interface VehicleForm {
    name: string;
    capacityKg: string;
    tyres: string;
}

const AddVehicleForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<VehicleForm>({
        defaultValues: {
            name: '',
            capacityKg: '',
            tyres: ''
        }
    });

    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const submit = async (data: VehicleForm) => {
        setLoading(true);
        setMsg(null);
        const payload = {
            name: data.name,
            capacityKg: Number(data.capacityKg),
            tyres: Number(data.tyres)
        };
        await postData(App_Url.link.ENDPOINT_LINKS.ADD_VEHICLE, payload)?.then((response) => {
            if (response?.data?.success) {
                toast.success(response?.data?.message)
                reset()
            }
        })?.catch((error) => {
            console.log("error ::", error)
            toast.error(error)
        })?.finally(() => {
            setLoading(false)
        })
    };

    return (
        <PageLayout className='bg-white m-5'>
            <div className="p-4 max-w-md mx-auto relative">
             
                <h2 className="text-xl font-bold mb-4">Add Vehicle</h2>

                {msg && (
                    <div className={`mb-3 p-2 ${msg.type === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
                        {msg.text}
                    </div>
                )}

                <form onSubmit={handleSubmit(submit)} className="space-y-3">
                    <InputField
                        label="Name"
                        placeholder="Vehicle Name"
                        register={register("name", { required: "Name is required" })}
                        error={errors.name?.message}
                        inputClassName="p-2  rounded"
                    />

                    <InputField
                        label="Capacity Kg"
                        placeholder="Capacity in Kg"
                        register={register("capacityKg", {
                            required: "Capacity is required",
                            pattern: { value: /^[0-9]+$/, message: "Must be a number" }
                        })}
                        error={errors.capacityKg?.message}
                        inputClassName="p-2  rounded"
                    />

                    <InputField
                        label="Tyres"
                        placeholder="Number of Tyres"
                        register={register("tyres", {
                            required: "Tyres count is required",
                            pattern: { value: /^[0-9]+$/, message: "Must be a number" }
                        })}
                        error={errors.tyres?.message}
                        inputClassName="p-2  rounded"
                    />

                    <Button className='px-10 py-2 rounded-md text-white bg-primary-blue' type='submit' label={'Save'} disabled={loading} spinnerColor={'bg-white'} isLoading={loading} />
                </form>
            </div>
        </PageLayout>
    );
};

export default AddVehicleForm;
