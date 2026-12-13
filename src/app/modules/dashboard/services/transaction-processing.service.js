(function(){
'use strict';
angular.module('creditCardDashboard').service('TransactionProcessingService',TransactionProcessingService);
TransactionProcessingService.$inject=['$http','$q'];
function TransactionProcessingService($http,$q){
var service={getMonthlySpend:getMonthlySpend,getOutstandingAmount:getOutstandingAmount};
return service;
function getMonthlySpend(){
var deferred=$q.defer();
var currentMonth=new Date().toISOString().slice(0,7);
$http.get('/api/transactions/monthly?month='+currentMonth).then(function(response){
var total=0;
if(response.data&&response.data.transactions){
for(var i=0;i<response.data.transactions.length;i++){
total+=response.data.transactions[i].amount||0;
}
}
deferred.resolve(total);
}).catch(function(error){
deferred.resolve(getMockMonthlySpend());
});
return deferred.promise;
}
function getOutstandingAmount(){
var deferred=$q.defer();
$http.get('/api/transactions/outstanding').then(function(response){
deferred.resolve(response.data.outstanding||0);
}).catch(function(error){
deferred.resolve(getMockOutstanding());
});
return deferred.promise;
}
function getMockMonthlySpend(){
return 4567.89;
}
function getMockOutstanding(){
return 12345.67;
}
}
})();