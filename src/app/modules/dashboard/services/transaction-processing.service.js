(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('TransactionProcessingService',TransactionProcessingService);
TransactionProcessingService.$inject=['$http','$q','API_CONFIG'];
function TransactionProcessingService($http,$q,API_CONFIG){
var service={
getCurrentMonthSummary:getCurrentMonthSummary
};
return service;
function getCurrentMonthSummary(){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.transactionsSummary;
return $http.get(url).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
}
})();