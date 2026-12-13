(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiCard',function(){return{restrict:'E',scope:{title:'@',value:'@',icon:'@',color:'@'},template:'<div class="panel panel-{{color||"default"}}" style="margin:10px;"><div class="panel-body"><div class="row"><div class="col-xs-3"><i class="glyphicon glyphicon-{{icon}}" style="font-size:3em;"></i></div><div class="col-xs-9 text-right"><div style="font-size:2em;font-weight:bold;">{{value}}</div><div>{{title}}</div></div></div></div></div>'};});
})();