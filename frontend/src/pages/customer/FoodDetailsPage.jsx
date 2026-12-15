import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';

import { useSelector } from 'react-redux';

import {
  ArrowLeft,
  ShoppingBag,
} from 'lucide-react';

import {
  useAddCartItemMutation,
  useGetFoodItemQuery,
} from '../../services/baseApi';

import {
  Button,
  ErrorMessage,
  Loading,
} from '../../components/common/UI';

import { money } from '../../utils/format';


export default function FoodDetailsPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { access, user } = useSelector(
    (state) => state.auth
  );

  const {
    data: food,
    isLoading,
    isError,
    error,
  } = useGetFoodItemQuery(id);

  const [addItem, addState] =
    useAddCartItemMutation();


  async function addToCart() {

    if (!access || user?.role !== 'CUSTOMER') {
      navigate('/login');
      return;
    }

    try {

      await addItem({
        food_item: food.id,
        quantity: 1,
      }).unwrap();

      window.alert('Item added to cart.');

    } catch (err) {

      window.alert(
        err?.data?.detail ||
        'Could not add this item.'
      );

    }
  }


  if (isLoading) {
    return <Loading />;
  }


  if (isError) {

    return (

      <section className="mx-auto max-w-5xl px-5 py-12">

        <ErrorMessage error={error} />

        <Link
          to="/menu"
          className="mt-4 inline-block font-semibold text-terracotta"
        >
          Back to menu
        </Link>

      </section>

    );

  }


  return (

    <section className="mx-auto max-w-6xl px-5 py-12">

      <Link
        to="/menu"
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-terracotta"
      >
        <ArrowLeft size={17} />
        Back to menu
      </Link>


      <article className="grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2">


        {/* Food image */}

        <div className="min-h-72 bg-sage/10">

          {food.image ? (

            <img
              src={food.image}
              alt={food.name}
              className="h-full min-h-72 w-full object-cover"
            />

          ) : (

            <div className="flex min-h-72 h-full items-center justify-center text-7xl">
              🍽️
            </div>

          )}

        </div>


        {/* Food information */}

        <div className="flex flex-col justify-center p-7 md:p-10">

          <p className="text-xs font-bold uppercase tracking-widest text-terracotta">
            {food.category_name || 'Menu item'}
          </p>


          <h1 className="mt-3 text-3xl font-black text-forest md:text-4xl">
            {food.name}
          </h1>


          <p className="mt-5 leading-7 text-charcoal/65">
            {food.description ||
              'A freshly prepared item from our menu.'}
          </p>


          <div className="mt-7 flex flex-wrap items-center gap-5">

            <p className="text-2xl font-black text-terracotta">
              {money(food.price)}
            </p>

            <p className="text-sm text-charcoal/55">
              Preparation: {food.preparation_time} minutes
            </p>

          </div>


          <div className="mt-8 flex flex-wrap items-center gap-3">

            <Button
              onClick={addToCart}
              disabled={
                !food.is_available ||
                addState.isLoading
              }
            >

              <ShoppingBag size={17} />

              {food.is_available
                ? 'Add to cart'
                : 'Currently unavailable'}

            </Button>


            <Link
              to="/cart"
              className="rounded-xl border border-forest px-5 py-3 text-sm font-semibold text-forest"
            >
              View cart
            </Link>

          </div>

        </div>

      </article>

    </section>

  );
}