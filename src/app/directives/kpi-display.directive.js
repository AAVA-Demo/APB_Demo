(function(){
'use strict';
angular.module('creditCardApp').directive('kpiDisplay',[function(){
return{
restrict:'E',scope:{label:'@',value:'@',icon:'@'},template:'<div class="kpi-card panel panel-default"><div class="panel-body"><div class="kpi-icon"><span class="glyphicon {{icon}}"></span></div><div class="kpi-content"><h4>{{label}}</h4><p class="kpi-value">{{value}}</p></div></div></div>'
};
}]);
})();