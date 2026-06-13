import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlServerdnsaliases implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Serverdnsaliases',
                name: 'N8nDevAzureSqlServerdnsaliases',
                icon: { light: 'file:./azure-sql-serverdnsaliases.png', dark: 'file:./azure-sql-serverdnsaliases.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure SQL Database REST API manages database services.',
                defaults: { name: 'Azure SQL Serverdnsaliases' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlServerdnsaliasesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
