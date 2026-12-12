(function(){
'use strict';
angular.module('creditCardApp')
.factory('cardInfoFactory',['$http','$q','$rootScope',function($http,$q,$rootScope){
var factory={};
factory.getCardDetails=function(cardId){
return $http.get($rootScope.apiBaseUrl+'/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();