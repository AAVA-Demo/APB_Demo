(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',['$http','$q',function($http,$q){
var self=this;
self.fetchDashboardKpis=function(){
var deferred=$q.defer();
$http.get('/api/dashboard/kpis').then(function(response){
var data=response.data;
if(!data.availableCredit&&data.totalCreditLimit&&data.outstandingAmount){
data.availableCredit=data.totalCreditLimit-data.outstandingAmount;
}
data.lastUpdated=new Date();
deferred.resolve(data);
},function(error){
var mockData={
monthlySpend:3245.67,
totalCreditLimit:30000,
availableCredit:22500,
outstandingAmount:7500,
lastUpdated:new Date()
};
deferred.resolve(mockData);
});
return deferred.promise;
};
}]);
})();