
from django.urls import path

from .views import (
    AvailableTablesView,
    OrderListView,
    OrderDetailView,
    PlaceOrderView,
    UpdateOrderStatusView,
)

urlpatterns = [
    path(
        "",
        OrderListView.as_view(),
        name="order-list",
    ),
    path(
        "place/",
        PlaceOrderView.as_view(),
        name="order-place",
    ),
    path(
        "available-tables/",
        AvailableTablesView.as_view(),
        name="available-tables",
    ),
    path(
        "<int:pk>/",
        OrderDetailView.as_view(),
        name="order-detail",
    ),
    path(
        "<int:pk>/status/",
        UpdateOrderStatusView.as_view(),
        name="order-status",
    ),
]
