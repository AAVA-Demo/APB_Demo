(function(){
'use strict';
angular.module('creditCardApp').factory('CardAggregationFactory',['$http','$q',function($http,$q){
var baseUrl='/api/cards';
return{
fetchAllCards:function(){
var deferred=$q.defer();
$http.get(baseUrl).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
fetchCardById:function(id){
var deferred=$q.defer();
$http.get(baseUrl+'/'+id).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
fetchCardSpendAnalysis:function(id){
var deferred=$q.defer();
$http.get(baseUrl+'/'+id+'/spend').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();