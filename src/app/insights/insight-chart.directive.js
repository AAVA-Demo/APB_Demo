(function(){
'use strict';
angular.module('creditCardApp').directive('insightChart',[function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
link:function(scope,element){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
scope.$watch('data',function(newData){
if(!newData||!newData.length)return;
var labels=newData.map(function(d){return d.category||d.month;});
var values=newData.map(function(d){return d.totalSpend||d.totalAmount;});
if(scope.chart){scope.chart.destroy();}
scope.chart=new Chart(ctx,{type:scope.type||'bar',data:{labels:labels,datasets:[{label:'Spend ($)',data:values,backgroundColor:'rgba(255,159,64,0.6)',borderColor:'rgba(255,159,64,1)',borderWidth:1}]},options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
});
scope.$on('$destroy',function(){if(scope.chart){scope.chart.destroy();}});
}
};
}]);
})();