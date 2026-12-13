(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardDataFactory',['$resource',function($resource){
return $resource('/api/users/:userId/kpis',{userId:'@userId'},{
getAggregatedMetrics:{method:'GET',interceptor:{response:function(response){
if(!response.data){
return{monthlySpend:4500,totalCreditLimit:15000,availableCredit:10000,outstandingAmount:5000,lastUpdated:new Date()};
}
return response.data;
}}}
});
}]);
})();