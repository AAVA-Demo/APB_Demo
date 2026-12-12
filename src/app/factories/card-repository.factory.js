(function(){
'use strict';
angular.module('creditCardApp').factory('CardRepositoryFactory',['$http','$q',function($http,$q){
var factory={};
factory.getCardsByIds=function(cardIds){
var deferred=$q.defer();
$http.post('/api/cards/batch',{cardIds:cardIds}).then(function(response){
deferred.resolve(response.data||[]);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
return factory;
}]);
})();