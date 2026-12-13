(function(){
'use strict';
angular.module('creditCardApp').directive('kpiWidget',[function(){
return{
restrict:'E',scope:{label:'=',value:'=',icon:'='},template:'<div class="panel panel-success"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon {{icon}}"></span> {{label}}</h3></div><div class="panel-body"><h2>${{value | number:0}}</h2></div></div>'
};
}]);
})();