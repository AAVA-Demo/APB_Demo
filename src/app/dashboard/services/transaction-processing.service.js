(function(){
'use strict';
angular.module('creditCardDashboard').service('TransactionProcessingService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const self=this;
self.getMonthlyTransactions=function(){
const deferred=$q.defer();
const currentDate=new Date();
const startOfMonth=new Date(currentDate.getFullYear(),currentDate.getMonth(),1);
const endOfMonth=new Date(currentDate.getFullYear(),currentDate.getMonth()+1,0);
const params={start:startOfMonth.toISOString(),end:endOfMonth.toISOString()};
$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions,{params:params}).then(function(response){
const transactions=response.data||[];
const totalSpend=transactions.reduce(function(sum,txn){
return sum+(txn.amount||0);
},0);
deferred.resolve({transactions:transactions,totalSpend:totalSpend});
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();