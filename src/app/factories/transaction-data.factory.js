(function() {
'use strict';
angular.module('creditCardApp')
.factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
function getTransactions(params) {
var config = { params: params || {} };
return $http.get('/api/transactions', config)
.then(function(response) {
return response.data;
})
.catch(function(error) {
return $q.reject(error);
});
}
return {
getTransactions: getTransactions
};
}]);
})();