(function(){
'use strict';
angular.module('creditCardApp').factory('CategorizationFactory',['$http','$q',function($http,$q){
var baseUrl='/api/transactions';
return{
fetchCategorizedTransactions:function(params){
var deferred=$q.defer();
$http.get(baseUrl+'/categorized',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
fetchAnalytics:function(params){
var deferred=$q.defer();
$http.get(baseUrl+'/analytics',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();