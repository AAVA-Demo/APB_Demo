(function() {
'use strict';
angular.module('app.transactions').factory('SearchFilterFactory', function() {
return {
buildQueryParams: function(filters) {
const params = {};
if (filters.cardId) params.cardId = filters.cardId;
if (filters.category) params.category = filters.category;
if (filters.startDate) params.startDate = filters.startDate;
if (filters.endDate) params.endDate = filters.endDate;
if (filters.searchText) params.searchText = filters.searchText;
if (filters.minAmount) params.minAmount = filters.minAmount;
if (filters.maxAmount) params.maxAmount = filters.maxAmount;
return params;
}
};
});
})();