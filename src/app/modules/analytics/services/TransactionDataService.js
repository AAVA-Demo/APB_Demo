(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var service={};
service.fetchTransactions=function(dateRange){
var deferred=$q.defer();
var params={};
if(dateRange&&dateRange.startDate){
params.startDate=dateRange.startDate;
}
if(dateRange&&dateRange.endDate){
params.endDate=dateRange.endDate;
}
$http({
method:'GET',
url:'/api/transactions',
params:params,
headers:AuthService.getAuthHeaders()
}).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return service;
}]);
})();