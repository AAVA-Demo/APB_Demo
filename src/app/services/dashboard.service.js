(function(){
'use strict';
angular.module('creditCardApp').factory('DashboardService',['$http','$q',function($http,$q){
const API_BASE='/api/dashboard';
return{
getKPIs:function(userId){
const deferred=$q.defer();
$http.get(API_BASE+'/kpis',{params:{userId:userId}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();