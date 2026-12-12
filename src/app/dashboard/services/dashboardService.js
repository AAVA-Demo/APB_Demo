(function(){
'use strict';
angular.module('dashboard.module')
.factory('dashboardService',['$http','$q',function($http,$q){
return{
getKPIs:function(userId){
return $http.get('/api/dashboard/kpis',{params:{userId:userId}})
.then(function(response){
return response.data;
})
.catch(function(error){
return{
userId:userId,
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastUpdated:new Date()
};
});
}
};
}]);
})();