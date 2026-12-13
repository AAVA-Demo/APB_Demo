(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',[function(){
return{
restrict:'E',scope:{data:'=',type:'@',title:'@'},template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
var ctx=document.getElementById(scope.chartId);
if(!ctx){
setTimeout(function(){
scope.renderChart(newData);
},100);
return;
}
scope.renderChart(newData);
},true);
scope.renderChart=function(data){
var ctx=document.getElementById(scope.chartId);
if(!ctx)return;
var labels,values;
if(scope.type==='category'){
labels=data.map(function(d){return d.category;});
values=data.map(function(d){return d.totalSpend;});
}else if(scope.type==='trend'){
labels=data.map(function(d){return d.month;});
values=data.map(function(d){return d.totalSpend;});
}else{
labels=data.map(function(d){return d.category||d.month;});
values=data.map(function(d){return d.totalSpend;});
}
var chartType=scope.type==='category'?'pie':'line';
new Chart(ctx,{type:chartType,data:{labels:labels,datasets:[{label:scope.title||'Spending',data:values,backgroundColor:scope.type==='category'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:'rgba(54,162,235,0.2)',borderColor:scope.type==='category'?[]:'rgba(54,162,235,1)',borderWidth:2,fill:scope.type!=='category'}]},options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.title||'Spending'}}});
};
}
};
}]);
})();