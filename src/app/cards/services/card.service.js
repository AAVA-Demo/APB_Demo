(function(){
'use strict';
angular.module('cardMonitoringModule').factory('CardService',CardService);
CardService.$inject=['$resource','$http','$q'];
function CardService($resource,$http,$q){
var Card=$resource('/api/cards/:id',{id:'@id'},{query:{method:'GET',isArray:true},get:{method:'GET'},save:{method:'POST'},delete:{method:'DELETE'}});
var service={
getAllCards:function(){
return Card.query().$promise;
},
getCardById:function(id){
return Card.get({id:id}).$promise;
}
};
return service;
}
})();