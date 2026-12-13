(function(){
'use strict';
angular.module('analyticsModule').service('TransactionDataService',['ApiGatewayService','$q','$filter',function(ApiGatewayService,$q,$filter){
this.filterTransactions=function(filters){
var deferred=$q.defer();
ApiGatewayService.get('/transactions/history').then(function(data){
var filtered=data;
if(filters.startDate){
filtered=$filter('filter')(filtered,function(txn){
return new Date(txn.date)>=new Date(filters.startDate);
});
}
if(filters.endDate){
filtered=$filter('filter')(filtered,function(txn){
return new Date(txn.date)<=new Date(filters.endDate);
});
}
if(filters.category){
filtered=$filter('filter')(filtered,{category:filters.category});
}
deferred.resolve(filtered);
},function(error){
var mockTransactions=[{transactionId:'txn001',amount:45.67,date:new Date('2024-01-15'),merchant:'Starbucks',category:'Food & Dining',cardId:'card001',description:'Coffee'},{transactionId:'txn002',amount:89.99,date:new Date('2024-01-16'),merchant:'Shell',category:'Fuel',cardId:'card002',description:'Gas'},{transactionId:'txn003',amount:234.56,date:new Date('2024-01-17'),merchant:'Amazon',category:'Shopping',cardId:'card001',description:'Electronics'}];
deferred.resolve(mockTransactions);
});
return deferred.promise;
};
}]);
})();