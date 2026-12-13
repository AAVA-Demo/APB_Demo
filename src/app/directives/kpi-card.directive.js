(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return{restrict:'E',scope:{label:'@',value:'@',icon:'@'},template:'<div class="panel panel-info"><div class="panel-body"><div class="row"><div class="col-xs-3"><span class="glyphicon {{icon}}" style="font-size:48px;"></span></div><div class="col-xs-9 text-right"><div style="font-size:24px;font-weight:bold;">{{value}}</div><div>{{label}}</div></div></div></div></div>'};
}]);
})();