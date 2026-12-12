(function(){
'use strict';
angular.module('creditCardApp').service('HistoricalDataService',['$http','AuthService','$q',function($http,AuthService,$q){
var self=this;
self.getHistoricalTransactions=function(userId,dateRange){
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
var url='/api/transactions/historical?userId='+userId;
if(dateRange&&dateRange.start&&dateRange.end){
url+='&start='+dateRange.start+'&end='+dateRange.end;
}
return $http.get(url,config).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();