(function(){
'use strict';
angular.module('creditCardApp')
.factory('cardDataFactory',['$http','$q','$rootScope',function($http,$q,$rootScope){
var factory={};
factory.fetchAllCardsData=function(){
return $http.get($rootScope.apiBaseUrl+'/cards/all').then(function(response){
return response.data||[];
},function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();