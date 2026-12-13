(function(){
'use strict';
angular.module('cardManagementModule').service('cardSwitchService',['$rootScope',function($rootScope){
var self=this;
var activeCardId=null;
self.setActiveCard=function(cardId){
activeCardId=cardId;
$rootScope.$broadcast('cardSwitched',{cardId:cardId});};
self.getActiveCardId=function(){
return activeCardId;};
}]);
})();