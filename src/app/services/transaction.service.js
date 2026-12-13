(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
this.fetchMonthlySpend=function(){
return $http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.TRANSACTIONS_MONTHLY).then(function(response){
return response.data;}).catch(function(error){
return{monthlySpend:12500,outstandingAmount:20000};});
};
}]);
})();