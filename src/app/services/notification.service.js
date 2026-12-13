(function(){
'use strict';
angular.module('creditCardApp').service('NotificationService',[function(){
const self=this;
self.show=function(msg,type){
alert((type||'info').toUpperCase()+': '+msg);
};
self.error=function(msg){
self.show(msg,'error');
};
self.success=function(msg){
self.show(msg,'success');
};
}]);
})();