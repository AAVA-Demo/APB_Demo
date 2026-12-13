(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
var apiBase='/api';
self.fetchTransactions=function(userId,dateRange){
var deferred=$q.defer();
var params={userId:userId};
if(dateRange&&dateRange.from)params.from=dateRange.from;
if(dateRange&&dateRange.to)params.to=dateRange.to;
$http({
method:'GET',
url:apiBase+'/transactions',
params:params,
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
deferred.resolve(response.data.transactions||response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();