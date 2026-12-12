angular.module('creditCardApp').service('TransactionService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getTransactions = function(cardId, page, pageSize, filterCriteria) {
let url = API_BASE + '/transactions?page=' + page + '&size=' + pageSize;
if (cardId) {
url += '&cardId=' + cardId;
}
if (filterCriteria && filterCriteria.merchant) {
url += '&merchant=' + encodeURIComponent(filterCriteria.merchant);
}
if (filterCriteria && filterCriteria.startDate) {
url += '&startDate=' + filterCriteria.startDate;
}
if (filterCriteria && filterCriteria.endDate) {
url += '&endDate=' + filterCriteria.endDate;
}
return $http.get(url).then(function(response) {
return {
transactions: response.data.transactions || response.data,
totalRecords: response.data.totalRecords || response.data.length
};
}).catch(function(error) {
console.error('Error fetching transactions:', error);
return $q.reject(error);
});
};
this.getCardWiseSpend = function() {
return $http.get(API_BASE + '/transactions/cardwise-spend').then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching card-wise spend:', error);
return $q.reject(error);
});
};
}]);