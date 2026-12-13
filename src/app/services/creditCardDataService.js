(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardDataService',['$http','$q',function($http,$q){
var mockKPIData={monthlySpend:12450.75,totalCreditLimit:50000,availableCredit:32500,outstandingAmount:5200,lastUpdated:new Date().toISOString()};
function fetchCreditLimitData(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve({totalCreditLimit:mockKPIData.totalCreditLimit,availableCredit:mockKPIData.availableCredit});
},300);
return deferred.promise;
}
return{fetchCreditLimitData:fetchCreditLimitData};
}]);
})();