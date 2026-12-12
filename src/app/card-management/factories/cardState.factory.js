(function(){
'use strict';
angular.module('cardManagementModule').factory('CardStateFactory',['$window',function($window){
var STORAGE_KEY='activeCardId';
return{
setActiveCard:function(cardId){
$window.localStorage.setItem(STORAGE_KEY,cardId);
},
getActiveCard:function(){
return $window.localStorage.getItem(STORAGE_KEY);
}
};
}]);
})();