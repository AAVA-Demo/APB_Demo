(function(){
'use strict';
angular.module('creditCardApp')
.factory('cardRepositoryFactory',['$http','$q','$rootScope',function($http,$q,$rootScope){
var factory={};
factory.getCardById=function(cardId){
return $http.get($rootScope.apiBaseUrl+'/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();