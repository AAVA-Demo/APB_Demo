(function(){
'use strict';
angular.module('creditCardApp')
.factory('creditCardDataFactory',['$http','$q','$rootScope',function($http,$q,$rootScope){
var factory={};
factory.fetchAllCards=function(){
return $http.get($rootScope.apiBaseUrl+'/cards').then(function(response){
return response.data||[];
},function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();