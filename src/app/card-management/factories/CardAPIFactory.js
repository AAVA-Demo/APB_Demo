(function(){
'use strict';
angular.module('cardManagement').factory('CardAPIFactory',['$http',function($http){
const factory={};
const API_BASE='/api/cards';
factory.getCards=function(userId){
return $http.get(API_BASE+'?userId='+userId);
};
factory.getCardDetails=function(cardId){
return $http.get(API_BASE+'/'+cardId);
};
return factory;
}]);
})();