(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var service=this;
service.getKPIData=function(){
var deferred=$q.defer();
var token=AuthFactory.getSessionToken();
setTimeout(function(){
var kpiData={
userId:'user123',
monthlySpend:35500,
totalCreditLimit:225000,
availableCredit:175000,
outstandingAmount:50000,
lastUpdated:new Date().toISOString()
};
deferred.resolve(kpiData);
},800);
return deferred.promise;
};
}]);
})();