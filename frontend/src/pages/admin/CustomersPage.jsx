import { useState } from 'react';

import {
  useGetCustomersQuery,
  useUpdateCustomerMutation,
  useDeactivateCustomerMutation,
  useActivateCustomerMutation,
} from '../../services/baseApi';

import {
  Button,
  ErrorMessage,
  Loading,
  PageTitle,
} from '../../components/common/UI';


export default function CustomersPage() {

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    phone_number: '',
    address: '',
  });

  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState(null);

  const {
    data,
    isLoading,
    isError,
    error,
  } = useGetCustomersQuery({
    search,
    page,
  });

  const [updateCustomer, updateState] =
    useUpdateCustomerMutation();

  const [deactivateCustomer, deactivateState] =
    useDeactivateCustomerMutation();

  const [activateCustomer, activateState] =
    useActivateCustomerMutation();

  const customers = data?.results || [];

  const isSaving =
    updateState.isLoading ||
    deactivateState.isLoading ||
    activateState.isLoading;


  function startEditing(customer) {

    setEditing(customer.id);

    setForm({
      first_name: customer.first_name || '',
      last_name: customer.last_name || '',
      phone_number: customer.phone_number || '',
      address: customer.address || '',
    });

    setFormError(null);
    setMessage('');
  }


  async function saveCustomer(event) {

    event.preventDefault();

    setFormError(null);
    setMessage('');

    try {

      await updateCustomer({
        id: editing,
        ...form,
      }).unwrap();

      setEditing(null);

      setMessage(
        'Customer information updated.'
      );

    } catch (err) {

      setFormError(
        err?.data || {
          detail: 'Could not update this customer.',
        }
      );

    }
  }


  async function changeAccountStatus(customer) {

    const action = customer.is_active
      ? 'deactivate'
      : 'reactivate';

    if (
      !window.confirm(
        `Are you sure you want to ${action} ${customer.email}?`
      )
    ) {
      return;
    }

    setMessage('');

    try {

      if (customer.is_active) {

        await deactivateCustomer(
          customer.id
        ).unwrap();

      } else {

        await activateCustomer(
          customer.id
        ).unwrap();

      }

      setMessage(
        `Customer account ${action}d successfully.`
      );

    } catch (err) {

      setMessage(
        err?.data?.detail ||
        `Could not ${action} this account.`
      );

    }
  }


  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <ErrorMessage error={error} />;
  }


  return (
    <>

      <PageTitle
        eyebrow="Administration"
        title="Customer management"
        description="Search customer accounts, update contact information, and control account access."
      />


      {message && (
        <p className="mb-5 rounded-xl bg-white p-4 text-sm text-forest">
          {message}
        </p>
      )}


      {/* Search */}

      <div className="mb-6 rounded-2xl bg-white p-4">

        <label className="block">

          <span className="mb-2 block text-sm font-semibold text-charcoal">
            Search customers
          </span>

          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by name, email or phone number"
            className="w-full rounded-xl border border-sage/20 px-4 py-3 outline-none focus:border-terracotta"
          />

        </label>

      </div>


      {/* Edit customer form */}

      {editing !== null && (

        <form
          onSubmit={saveCustomer}
          className="mb-6 grid gap-4 rounded-2xl bg-white p-6 md:grid-cols-2"
        >

          <div className="md:col-span-2">

            <h2 className="text-lg font-bold text-forest">
              Edit customer information
            </h2>

            <p className="mt-1 text-sm text-charcoal/55">
              Email and account role cannot be changed here.
            </p>

          </div>


          {formError && (
            <div className="md:col-span-2">
              <ErrorMessage error={formError} />
            </div>
          )}


          <label className="block text-sm font-semibold">
            First name

            <input
              required
              maxLength={150}
              value={form.first_name}
              onChange={(e) =>
                setForm({
                  ...form,
                  first_name: e.target.value,
                })
              }
              className="mt-2 w-full rounded-xl border border-sage/20 px-4 py-3 font-normal"
            />

          </label>


          <label className="block text-sm font-semibold">
            Last name

            <input
              required
              maxLength={150}
              value={form.last_name}
              onChange={(e) =>
                setForm({
                  ...form,
                  last_name: e.target.value,
                })
              }
              className="mt-2 w-full rounded-xl border border-sage/20 px-4 py-3 font-normal"
            />

          </label>


          <label className="block text-sm font-semibold">
            Phone number

            <input
              maxLength={20}
              value={form.phone_number}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone_number: e.target.value,
                })
              }
              className="mt-2 w-full rounded-xl border border-sage/20 px-4 py-3 font-normal"
            />

          </label>


          <label className="block text-sm font-semibold">
            Address

            <textarea
              rows={3}
              value={form.address}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: e.target.value,
                })
              }
              className="mt-2 w-full rounded-xl border border-sage/20 px-4 py-3 font-normal"
            />

          </label>


          <div className="flex gap-3 md:col-span-2">

            <Button
              type="submit"
              disabled={updateState.isLoading}
            >
              Save changes
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setEditing(null)}
            >
              Cancel
            </Button>

          </div>

        </form>

      )}


      {/* Customer table */}

      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">

        <table className="w-full text-left text-sm">

          <thead className="bg-ivory text-charcoal/70">

            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Address</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>

          </thead>


          <tbody>

            {customers.map((customer) => (

              <tr
                key={customer.id}
                className="border-t border-sage/10 align-top"
              >

                <td className="p-4">

                  <p className="font-semibold text-forest">
                    {`${customer.first_name} ${customer.last_name}`.trim() || 'Unnamed customer'}
                  </p>

                  <p className="mt-1 text-xs text-charcoal/55">
                    {customer.email}
                  </p>

                </td>


                <td className="p-4">
                  {customer.phone_number || '—'}
                </td>


                <td className="max-w-xs whitespace-normal p-4">
                  {customer.address || '—'}
                </td>


                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      customer.is_active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {customer.is_active ? 'Active' : 'Inactive'}
                  </span>

                </td>


                <td className="p-4">

                  <div className="flex flex-wrap gap-3">

                    <button
                      type="button"
                      onClick={() => startEditing(customer)}
                      className="font-semibold text-terracotta"
                    >
                      Edit
                    </button>


                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() =>
                        changeAccountStatus(customer)
                      }
                      className={`font-semibold ${
                        customer.is_active
                          ? 'text-red-600'
                          : 'text-green-700'
                      }`}
                    >
                      {customer.is_active
                        ? 'Deactivate'
                        : 'Reactivate'}
                    </button>

                  </div>

                </td>

              </tr>

            ))}


            {customers.length === 0 && (

              <tr>
                <td
                  colSpan="5"
                  className="p-10 text-center text-charcoal/55"
                >
                  No customers found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>


      {/* Pagination */}

      <div className="mt-4 flex items-center justify-between">

        <p className="text-sm text-charcoal/55">
          {data?.count ?? customers.length} customer(s)
        </p>

        <div className="flex gap-2">

          <Button
            variant="outline"
            disabled={!data?.previous || isSaving}
            onClick={() =>
              setPage((current) =>
                Math.max(1, current - 1)
              )
            }
          >
            Previous
          </Button>

          <Button
            variant="outline"
            disabled={!data?.next || isSaving}
            onClick={() =>
              setPage((current) => current + 1)
            }
          >
            Next
          </Button>

        </div>

      </div>

    </>
  );
}