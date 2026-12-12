(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.fetchTransactions=function(dateRange){
var token=AuthService.getToken();
return $http({
method:'GET',
url:'/api/transactions',
headers:{'Authorization':'Bearer '+token},
params:{startDate:dateRange.startDate,endDate:dateRange.endDate}
}).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();